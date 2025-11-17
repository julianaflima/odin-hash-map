class HashMap {

	static #array = new Array(16).fill(null);
	// static #array = [];
	static #capacity = 16;
	static #loadFactor = 0.75;

	hash(key) {
		let hashCode = 0;

		const primeNumber = 31;
		for (let i = 0; i < key.length; i++) {
			hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % HashMap.#capacity;
		}

		return hashCode;
	}


	// get bucket in the array where the key:value should be
	_getBucket(key) {
		const index = this.hash(key);
		const bucket = HashMap.#array[index];
		return bucket;
	}


	#addValueKey (value, key) {
		const newEntry = {
			[key]: value,
			next: null
		}
		// console.log('key inside addvalue:', key)

		const index = this.hash(key);
		let bucket = this._getBucket(key);

		// if bucket is empty
		if ( bucket == undefined ) {
			HashMap.#array[index] = newEntry;
		} //
		// go over each node and check if the key is already there
		else {
			let tempHead = bucket;

			// find the node that points to null or already has key
			while (tempHead.next !== null && !tempHead.hasOwnProperty(key)) {
					tempHead = tempHead.next;
			}

			if (tempHead.hasOwnProperty(key)){
				tempHead[key] = value;
			} else if (tempHead.next == null) {
				tempHead.next = newEntry;
			}
		}
	}


	#shouldResize () {
		const growthNumber = HashMap.#capacity * HashMap.#loadFactor;
		const numberOfEntries = this.length();

		if (numberOfEntries >= growthNumber) {
			HashMap.#capacity = HashMap.#capacity * 2;

			// get a list of all entries 
			const allEntries = this.entries();

			// duplicate the array and erase all buckets
			HashMap.#array = new Array(HashMap.#capacity).fill(null)

			// copy the old entries to the new array
			for (let i = 0; i < allEntries.length; i++){
				// console.log(allEntries[i]);
				// console.log(allEntries[i][0].length);
				// console.log('key:' , allEntries[i][0])
				// console.log('value:' , allEntries[i][1])
				this.#addValueKey(allEntries[i][1], allEntries[i][0]);
			}

		}
	}

	set(value, key) {
		// Check if it's time increase the size of the array
		// const growthNumber = HashMap.#capacity * HashMap.#loadFactor;
		// const numberOfEntries = this.length();

		// if (numberOfEntries >= growthNumber) {
		// 	HashMap.#capacity = HashMap.#capacity * 2;

		// 	// get a list of all entries 
		// 	const allEntries = this.entries();

		// 	// duplicate the array and erase all buckets
		// 	HashMap.#array = new Array(HashMap.#capacity).fill(null)

		// 	// copy the old entries to the new array
		// 	for (let i = 0; i < allEntries.length; i++){
		// 		// console.log(allEntries[i]);
		// 		// console.log(allEntries[i][0].length);
		// 		// console.log('key:' , allEntries[i][0])
		// 		// console.log('value:' , allEntries[i][1])
		// 		this.#addValueKey(allEntries[i][1], allEntries[i][0]);
		// 	}

		// }

		this.#shouldResize();

		// Add new entry
		this.#addValueKey(value, key);

	}


	get(key) {
		const bucket = this._getBucket(key);
		return getValueFromKey(key, bucket);
	}


	has(key) {
		const bucket = this._getBucket(key);
		return getValueFromKey(key, bucket) ? true : false;
	}


	remove(key) {

		const index = this.hash(key);
		let tempHead = HashMap.#array[index];
		let oldHead = null;

		while ( tempHead != null && !tempHead.hasOwnProperty(key) ) {
				oldHead = tempHead;
				tempHead = oldHead.next;
		}

		// if the key doesn't exist
		if (!tempHead) {
			return false;
		}
		// if it's the only node in the buckt
		else if (!oldHead && tempHead.next == null) {
			HashMap.#array[index] = null;
			return true
		}
		// if it's the head node
		else if (!oldHead) {
			HashMap.#array[index] = tempHead.next;
			return true;
		}
		// all other cases are nodes in the middle
		else {
			oldHead.next = tempHead.next;
			return true;
		}

		return 'not dealt with yet'
	}

	length() {
		let counter = 0;

		for (let i = 0; i < HashMap.#capacity; i++) {
			counter += countNodesFromBucket(HashMap.#array[i]);
		}
		return counter;
	}


	clear() {
		for (let i = 0; i < HashMap.#capacity; i++){
			HashMap.#array[i] = null;
		}

		//TODO: reset to old capacity
	}


	keys() {
		let listOfAllKeys = [];

		for (let i = 0; i < HashMap.#capacity; i++) {
			// if (HashMap.#array[i]) {
			// console.log(Object.values(HashMap.#array[i]))
			// }

			const list = listOfKeysInABucket(HashMap.#array[i]);
			list.forEach((element) => listOfAllKeys.push(element)
					);
		}

		return listOfAllKeys;
	}


	values() {
		let listOfAllValues = [];

		for (let i = 0; i < HashMap.#capacity; i++) {
			const listPerBucket = listOfValuesInABucket(HashMap.#array[i]);
			listPerBucket.forEach((element) => listOfAllValues.push(element)
				);
		}

		return listOfAllValues;
	}


	entries() {
		let listOfAllKeyValuePairs = [];

		for (let i = 0; i < HashMap.#capacity; i++) {
			const listPerBucket = listOfEntriesInABucket(HashMap.#array[i]);
			listPerBucket.forEach((element) => listOfAllKeyValuePairs.push(element));
		}

		return listOfAllKeyValuePairs;
	}


	gett() {
		return HashMap.#array;
	}
}

// WORKING ON IT


function numberOfUsedBuckets(array, capacity){
	let counter = 0;

	for (let i = 0; i < capacity; i++) {
		if (!array[i]) {}
		else counter++;
	}

	return counter;
}




// DONE

function getValueFromKey(key, bucket) {
	if ( bucket == undefined || bucket == null) return null;
	if ( bucket.hasOwnProperty(key) ) return bucket[key];
	return getValueFromKey(key, bucket.next);
}


function countNodesFromBucket(bucket) {
	if (!bucket) return 0;
	return 1 + countNodesFromBucket(bucket.next);
}


function listOfKeysInABucket(bucket, list = []) {
	if (!bucket) return list;
	// get all keys which aren't 'next'
	const keys = Object.keys(bucket).filter((element) => element !== 'next');
	keys.forEach((key) => list.push(key));
	return listOfKeysInABucket(bucket.next, list);
}


function listOfValuesInABucket(bucket, list = []) {
	if (!bucket) return list;
	const keys = Object.keys(bucket).filter((element) => element !== 'next');
	keys.forEach((key) => list.push(bucket[keys])
		);
	return listOfValuesInABucket(bucket.next, list);
}


function listOfEntriesInABucket(bucket, list = []) {
	if (!bucket) return list;
	// console.log('first: ', Object.entries(bucket))
	const entries = Object.entries(bucket).filter(([key, value]) => key !== 'next');
	// console.log('entrie', entries)
	// console.log('length', entries.length)

	for (let i = 0; i < entries.length; i++){
		list.push(entries[i]);
	}
	// list.push(entries);
	// console.log('per bucket: ', list)

	return listOfEntriesInABucket(bucket.next, list);
}



export { HashMap }