---
type: method
interface: ISldWorks
member: GetUserTypeLibReferenceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetUserTypeLibReferenceCount

Gets the number of user-specified type library references.

## Signature

```csharp
System.Int32 GetUserTypeLibReferenceCount()
```

## Return Value

Number of user-specified type library references

## Remarks

Call this method before calling ISldWorks::IGetUserTypeLibReferences to get the size of the array for that method.

See Type Libraries for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number

## See Also

- `ISldWorks.UserTypeLibReferences`
- `ISldWorks.ISetUserTypeLibReferences`
- `ISldWorks.RemoveUserTypeLibReferences`
- `ISldWorks.IRemoveUserTypeLibReferences`
