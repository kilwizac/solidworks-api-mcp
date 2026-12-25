---
type: property
interface: ISldWorks
member: UserTypeLibReferences
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.UserTypeLibReferences

Gets and sets the user-specified type library references.

## Signature

```csharp
System.Object UserTypeLibReferences {get; set;}
```

## Return Value

Array of the user-specified type library references

## Remarks

An add-in can use this property to add its type library references after the add-in is loaded.

A user-specified type library first appears on the list of available references only after adding it and only after recording a macro.

User-specified type library references are not persistent across SOLIDWORKS Design sessions.

Only macros created after adding a user-specified type library reference can reference that type library.

See Type Libraries for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Add User-specified Type Library Reference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_User-specified_Type_Library_Reference_Example_VB.htm)

## See Also

- `ISldWorks.GetUserTypeLibReferenceCount`
- `ISldWorks.IGetUserTypeLibReferences`
- `ISldWorks.ISetUserTypeLibReferences`
- `ISldWorks.RemoveUserTypeLibReferences`
