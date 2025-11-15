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


	set(value, key) {
		const newEntry = {
			[key]: value,
			next: null
		}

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

		// TODO: Check if need to increase the size of the array
		const growthNumber = HashMap.#capacity * HashMap.#loadFactor;
		// console.log(growthNumber);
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
			delete HashMap.#array[index];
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
			counter = countNodesFromBucket(HashMap.#array[i], counter);
		}
		return counter;
	}

	gett() {
		return HashMap.#array;
	}
}


function getValueFromKey(key, bucket) {
	if ( bucket == undefined || bucket == null) return null;
	if ( bucket.hasOwnProperty(key) ) return bucket[key];
	return getValueFromKey(key, bucket.next);
}

function countNodesFromBucket(bucket, counter) {
	if (!bucket) return counter;
	counter = countNodesFromBucket(bucket.next, counter) + 1;
	return counter;
}


export { HashMap }