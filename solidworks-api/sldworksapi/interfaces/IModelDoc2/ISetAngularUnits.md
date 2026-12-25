---
type: method
interface: IModelDoc2
member: ISetAngularUnits
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ISetAngularUnits

Sets the current angular units.

## Signature

```csharp
void ISetAngularUnits(System.Int16 UType, System.Int16 FractBase, System.Int16 FractDenom, System.Int16 SigDigits)
```

## Parameters

- `UType` (System.Int16): Angular units as defined in swAngleUnit_e
- `FractBase` (System.Int16): Not supported; however, input to this field is required but is not used
- `FractDenom` (System.Int16): Not supported; however, input to this field is required but is not used
- `SigDigits` (System.Int16): Significant digits if using decimal units

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetAngularUnits`
- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.GetUnits`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.IGetUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.SetUnits`
- `IModelDoc2.LengthUnit`
