---
type: property
interface: IModelDoc2
member: LengthUnit
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
readonly: false
---

# IModelDoc2.LengthUnit

Gets and sets the same LengthUnit value used by IModelDoc2::GetUnits, IModelDoc2::IGetUnits, and IModelDoc2::SetUnits.

## Signature

```csharp
System.Int32 LengthUnit {get; set;}
```

## Return Value

Unit as defined in swLengthUnit_e

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetAngularUnits`
