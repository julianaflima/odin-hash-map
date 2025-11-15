class HashMap {

	static #array = [];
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


	// get element in the array where the key:value should be
	_getElement(key) {
		const index = this.hash(key);
		const element = HashMap.#array[index];
		return element;
	}


	set(value, key) {
		const newEntry = {
			[key]: value,
			next: null
		}

		const index = this.hash(key);
		let elAtIndex = this._getElement(key);

		// if bucket is empty
		if ( elAtIndex == undefined ) {
			HashMap.#array[index] = newEntry;
		} //
		// go over each node and check if the key is already there
		else {
			let tempHead = elAtIndex;

			// find the node that points to null or already has key
			while (tempHead.next !== null && !tempHead.hasOwnProperty(key)) {
					tempHead = tempHead.next;
			}

			if (tempHead.hasOwnProperty(key)){
				tempHead[key] = value;
			} else if  (tempHead.next == null) {
				tempHead.next = newEntry;
			}
		}

		// TODO: Check if need to increase the size of the array
		const growthNumber = HashMap.#capacity * HashMap.#loadFactor;
		// console.log(growthNumber);
	}

	get(key) {
		const element = this._getElement(key);
		return getValueFromKey(key, element);
	}

	has(key) {
		const element = this._getElement(key);
		return getValueFromKey(key, element) ? true : false;
	}

	remove(key) {
		// return false is the key is not in the map
		if (!this.has(key)) return false;

		const index = this.hash(key);
		const element = HashMap.#array[index];
		// console.log(element);
		// console.log(!element);

		// if it's the only element in the bucket, delete it
		if (element.next == null) {
			delete HashMap.#array[index];
			return true
		}

		let counter = 0;
		let isThere = false;
		let tempHead = HashMap.#array[index];
		let oldHead = HashMap.#array[index];
		// console.log('temphead: ')
		// console.log(tempHead[key]);

		while (!isThere) {
			counter++;
			if (tempHead.hasOwnProperty(key)) {
				isThere = true;
			}
			else {
				oldHead = tempHead;
				tempHead = oldHead.next;
			}
		}

		if (counter == 1) {
			HashMap.#array[index] = tempHead.next;
			return true;
		} else {
			oldHead.next = tempHead.next;
			return true;
		}
	}

	gett() {
		return HashMap.#array;
	}
}


function getValueFromKey(key, element) {
	if ( element == undefined || element == null) return null;
	if ( element.hasOwnProperty(key) ) return element[key];
	return getValueFromKey(key, element.next);
}


export { HashMap }