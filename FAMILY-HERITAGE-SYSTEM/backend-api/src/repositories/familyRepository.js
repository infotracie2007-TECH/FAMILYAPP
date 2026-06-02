const crypto = require('crypto');
const { appendSheetRow, readSheetRows } = require('../config/googleSheets');

const MEMBER_HEADERS = [
  'id',
  'owner_user_id',
  'full_name',
  'preferred_name',
  'gender',
  'birth_date',
  'death_date',
  'birth_place',
  'biography',
  'photo_url',
  'created_at',
  'updated_at',
];

const RELATIONSHIP_HEADERS = [
  'id',
  'owner_user_id',
  'from_member_id',
  'to_member_id',
  'relationship_type',
  'notes',
  'created_at',
];

async function listMembers(ownerUserId) {
  const members = await readSheetRows('family_members');
  return members
    .filter((member) => member.owner_user_id === ownerUserId)
    .sort((a, b) => a.full_name.localeCompare(b.full_name));
}

async function createMember(ownerUserId, member) {
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    owner_user_id: ownerUserId,
    full_name: member.fullName,
    preferred_name: member.preferredName || '',
    gender: member.gender || '',
    birth_date: member.birthDate || '',
    death_date: member.deathDate || '',
    birth_place: member.birthPlace || '',
    biography: member.biography || '',
    photo_url: member.photoUrl || '',
    created_at: now,
    updated_at: now,
  };

  await appendSheetRow('family_members', MEMBER_HEADERS, record);
  return record;
}

async function listRelationships(ownerUserId) {
  const relationships = await readSheetRows('family_relationships');
  return relationships
    .filter((relationship) => relationship.owner_user_id === ownerUserId)
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

async function createRelationship(ownerUserId, relationship) {
  const existing = await listRelationships(ownerUserId);
  const duplicate = existing.some((item) => (
    item.from_member_id === relationship.fromMemberId
    && item.to_member_id === relationship.toMemberId
    && item.relationship_type === relationship.relationshipType
  ));

  if (duplicate) {
    const err = new Error('Relationship already exists');
    err.code = 'DUPLICATE_RELATIONSHIP';
    throw err;
  }

  const record = {
    id: crypto.randomUUID(),
    owner_user_id: ownerUserId,
    from_member_id: relationship.fromMemberId,
    to_member_id: relationship.toMemberId,
    relationship_type: relationship.relationshipType,
    notes: relationship.notes || '',
    created_at: new Date().toISOString(),
  };

  await appendSheetRow('family_relationships', RELATIONSHIP_HEADERS, record);
  return record;
}

async function memberBelongsToOwner(ownerUserId, memberId) {
  const members = await listMembers(ownerUserId);
  return members.some((member) => member.id === memberId);
}

async function getTree(ownerUserId) {
  const [members, relationships] = await Promise.all([
    listMembers(ownerUserId),
    listRelationships(ownerUserId),
  ]);

  return { members, relationships };
}

module.exports = {
  listMembers,
  createMember,
  listRelationships,
  createRelationship,
  memberBelongsToOwner,
  getTree,
};
