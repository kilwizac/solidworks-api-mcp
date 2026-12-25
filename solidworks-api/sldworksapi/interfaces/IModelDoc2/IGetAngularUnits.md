---
type: method
interface: IModelDoc2
member: IGetAngularUnits
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetAngularUnits

Gets the current angular unit settings.

## Signature

```csharp
System.Int16 IGetAngularUnits()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 5 shorts (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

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

- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetAngularUnits`
- `IModelDoc2.GetUnits`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.IGetUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.SetUnits`
- `IModelDoc2.LengthUnit`
