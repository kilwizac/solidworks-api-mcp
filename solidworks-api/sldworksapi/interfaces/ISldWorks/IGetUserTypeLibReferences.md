---
type: method
interface: ISldWorks
member: IGetUserTypeLibReferences
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.IGetUserTypeLibReferences

Gets the specified user-specified type library references.

## Signature

```csharp
System.String IGetUserTypeLibReferences(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of user-specified type libraries

## Return Value

- in-process, unmanaged C++: Pointer to an array of strings for the user-specified type library references.

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISldWorks::GetUserTypeLibReferenceCount to get the value for NCount.

See Type Libraries for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISldWorks.ISetUserTypeLibReferences`
- `ISldWorks.RemoveUserTypeLibReferences`
- `ISldWorks.UserTypeLibReferences`
- `ISldWorks.IRemoveUserTypeLibReferences`
