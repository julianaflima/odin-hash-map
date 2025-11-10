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

	set(value, key) {
		const newEntry = {
			[key]: value,
			next: null
		}

		const index = this.hash(key);
		let elAtIndex = HashMap.#array[index];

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

	gett(key) {
		// console.log('here');
		let isThere = false;

		for (let i = 0; i < HashMap.#capacity; i++) {
			const element = HashMap.#array[i];			
				let isThere = false;
				
				if (hasKey(key, element, isThere)) {
					return true
				}
				// if (element == undefined) {
				// } else if (element.hasOwnProperty(key)) {
				// 	isThere = true;
				// 	break;
				// }
		}
		return isThere
	}


	get() {
		return HashMap.#array;
	}
}


function hasKey(key, element, isThere) {
	// console.log(element);
	if ( element == undefined ) {
		return false
	} else if ( element.hasOwnProperty(key) ) {
		return true
	} else if (element.next == null) {
		return false
	} else {
		// console.log(element.next)
		return hasKey(key, element.next, isThere);
	}
}


export { HashMap }