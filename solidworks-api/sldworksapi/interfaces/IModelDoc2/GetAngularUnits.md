---
type: method
interface: IModelDoc2
member: GetAngularUnits
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetAngularUnits

Gets the current angular unit settings.

## Signature

```csharp
System.Object GetAngularUnits()
```

## Return Value

Array of 5 shorts (see Remarks)

## Remarks

The format of the returned data is an array of 5 shorts:

[ AngleUnit, FractionBase, FractionValue, SignificantDigits, RoundToFraction ]

where:
- AngleUnit = current angular units. You can find the unit types in swAngleUnit_e.
- FractionBase = Not currently supported. Do not use the return value in this field.
- FractionValue = Not currently supported. Do not use the return value in this field.
- SignificantDigits = significant digits if using decimal units.
- RoundToFraction = Not currently supported. Do not use the return value in this field.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetAngularUnits`
- `IModelDoc2.GetUnits`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.IGetUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.SetUnits`
- `IModelDoc2.LengthUnit`
