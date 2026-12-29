module.exports = {
  target: (dependencyName) => {
    if (['bencode', '@types/bencode'].includes(dependencyName))
      return 'minor';
    return 'latest';
  }
}
