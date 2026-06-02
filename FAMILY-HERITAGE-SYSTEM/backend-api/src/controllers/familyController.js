const familyRepository = require('../repositories/familyRepository');

const ALLOWED_RELATIONSHIPS = new Set([
  'parent',
  'child',
  'spouse',
  'sibling',
  'guardian',
]);

function getOwnerUserId(req) {
  return req.user && req.user.id;
}

async function listMembers(req, res, next) {
  try {
    const members = await familyRepository.listMembers(getOwnerUserId(req));
    return res.json({ members });
  } catch (err) {
    return next(err);
  }
}

async function createMember(req, res, next) {
  try {
    const { fullName } = req.body;
    if (!fullName || !fullName.trim()) {
      return res.status(400).json({ error: 'fullName is required' });
    }

    const member = await familyRepository.createMember(getOwnerUserId(req), req.body);
    return res.status(201).json({ member });
  } catch (err) {
    return next(err);
  }
}

async function listRelationships(req, res, next) {
  try {
    const relationships = await familyRepository.listRelationships(getOwnerUserId(req));
    return res.json({ relationships });
  } catch (err) {
    return next(err);
  }
}

async function createRelationship(req, res, next) {
  try {
    const {
      fromMemberId,
      toMemberId,
      relationshipType,
    } = req.body;

    if (!fromMemberId || !toMemberId || !relationshipType) {
      return res.status(400).json({
        error: 'fromMemberId, toMemberId, and relationshipType are required',
      });
    }

    if (fromMemberId === toMemberId) {
      return res.status(400).json({ error: 'A member cannot be related to themselves' });
    }

    if (!ALLOWED_RELATIONSHIPS.has(relationshipType)) {
      return res.status(400).json({
        error: 'relationshipType must be parent, child, spouse, sibling, or guardian',
      });
    }

    const ownerUserId = getOwnerUserId(req);
    const [fromBelongsToOwner, toBelongsToOwner] = await Promise.all([
      familyRepository.memberBelongsToOwner(ownerUserId, fromMemberId),
      familyRepository.memberBelongsToOwner(ownerUserId, toMemberId),
    ]);

    if (!fromBelongsToOwner || !toBelongsToOwner) {
      return res.status(404).json({ error: 'One or both family members were not found' });
    }

    const relationship = await familyRepository.createRelationship(ownerUserId, req.body);
    return res.status(201).json({ relationship });
  } catch (err) {
    if (err.code === 'DUPLICATE_RELATIONSHIP') {
      return res.status(409).json({ error: 'Relationship already exists' });
    }

    return next(err);
  }
}

async function getTree(req, res, next) {
  try {
    const tree = await familyRepository.getTree(getOwnerUserId(req));
    return res.json({ tree });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  listMembers,
  createMember,
  listRelationships,
  createRelationship,
  getTree,
};
