---
type: method
interface: IModelDoc2
member: IGetUnits
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetUnits

Gets the current unit settings, fraction base, fraction value, and significant digits.

## Signature

```csharp
System.Int16 IGetUnits()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 5 shorts (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The format of the returned data is an array of shorts:

[ LengthUnit, FractionBase, FractionValue, SignificantDigits, RoundToFraction ]

where:
- LengthUnit = current model units as defined in swLengthUnit_e.
- FractionBase = decimal or fraction as defined in swFractionDisplay_e; fractional units are only valid if the model units are set to swINCHES or swFEETINCHES.
- FractionValue = denominator value if using fractional units.
- SignificantDigits = significant digits if using decimal units.
- RoundToFraction = flag denoting whether or not to round to the fraction; for example, if 4 was the denominator value and the actual value was .27, it is rounded to .25

You can also use IModelDoc2::LengthUnit, which provides access to the LengthUnit parameter.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get and Set Units (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Units_Example_CPlusPlus_COM.htm)

## See Also

- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.GetUnits`
- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetAngularUnits`
- `IModelDoc2.SetUnits`
