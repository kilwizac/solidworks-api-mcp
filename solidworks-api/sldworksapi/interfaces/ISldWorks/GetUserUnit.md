---
type: method
interface: ISldWorks
member: GetUserUnit
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [core, documents, ui]
---

# ISldWorks.GetUserUnit

Gets an empty IUserUnit object of the specified type.

## Signature

```csharp
System.Object GetUserUnit(System.Int32 UnitType)
```

## Parameters

- `UnitType` (System.Int32): Unit type as defined in swUserUnitsType_e

## Return Value

IUserUnit

## Remarks

The instance of IUserUnit returned by this method is read-write, not persistent, and not tied to any document. Use this instance as a template to store units properties at runtime.

Call IModelDoc2::GetUserUnit to get the user units of a document.

## Availability

SOLIDWORKS 2001 SP1, Revision Number 9.1

## See Also

- `ISldWorks.IGetUserUnit`
- `IModelDoc2.IGetUserUnit`
