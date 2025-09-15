export async function fetchArtwork(objectId: number): Promise<any> {
    const response = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectId}`);
    return await response.json();
  }
  