---
type: method
interface: ISldWorks
member: RemoveUserTypeLibReferences
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.RemoveUserTypeLibReferences

Removes the user-specified type library references.

## Signature

```csharp
System.Boolean RemoveUserTypeLibReferences(System.Object VTlbRef)
```

## Parameters

- `VTlbRef` (System.Object): Array of strings of the user-specified type library references

## Return Value

True if the user-specified type library references are removed, false if not

## Remarks

Any macro recorded after this method is called will not have references to the removed user-specified type libraries.

An add-in can use this method to remove its type library references when the add-in is unloaded.

See Type Libraries for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISldWorks.GetUserTypeLibReferenceCount`
- `ISldWorks.IGetUserTypeLibReferences`
- `ISldWorks.IRemoveUserTypeLibReferences`
- `ISldWorks.ISetUserTypeLibReferences`
- `ISldWorks.UserTypeLibReferences`
