---
type: method
interface: ISldWorks
member: IGetUserUnit
returns: UserUnit
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [core, documents, ui]
---

# ISldWorks.IGetUserUnit

Gets an empty IUserUnit object of the specified type.

## Signature

```csharp
UserUnit IGetUserUnit(System.Int32 UnitType)
```

## Parameters

- `UnitType` (System.Int32): Unit type as defined in swUserUnitsType_e

## Return Value

IUserUnit

## Remarks

The instance of IUserUnit returned by this method is read-write, not persistent, and not tied to any document. Use this instance as a template to store units properties at runtime.

Call IModelDoc2::IGetUserUnit to get the user units of a document.

## Availability

SOLIDWORKS 2001 SP1, Revision Number 9.1

## See Also

- `ISldWorks.GetUserUnit`
- `IModelDoc2.GetUserUnit`
