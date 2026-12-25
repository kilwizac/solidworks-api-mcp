---
type: method
interface: IModelDoc2
member: SetUnits
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetUnits

Sets the units used by the end-user for the model.

## Signature

```csharp
void SetUnits(System.Int16 UType, System.Int16 FractBase, System.Int16 FractDenom, System.Int16 SigDigits, System.Boolean RoundToFraction)
```

## Parameters

- `UType` (System.Int16): Model units as defined in swLengthUnit_e
- `FractBase` (System.Int16): Decimal or fraction as defined in swFractionDisplay_e
- `FractDenom` (System.Int16): Denominator of the smallest inch fraction to be used, for example, 64 for 1/64; valid only if FractBase is set to swFRACTION (see Remarks)
- `SigDigits` (System.Int16): Significant digits; valid only if FractBase is set to swDECIMAL
- `RoundToFraction` (System.Boolean): Flag denoting whether or not to round to the fraction; for example, if 4 is the denominator value given in FractDenom and the actual value is 0.27, it is rounded to 0.25

## Remarks

Fractional units are only valid if UType is set to swINCHES or swFEETINCHES.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get and Set Units (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Units_Example_CPlusPlus_COM.htm)
- [Example on the help page of IModelDoc2.SetUnits](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDoc2~SetUnits.html)

## See Also

- `IModelDoc2.GetUnits`
- `IModelDoc2.IGetUnits`
- `IModelDoc2.GetAngularUnits`
- `IModelDoc2.GetUserUnit`
- `IModelDoc2.IGetAngularUnits`
- `IModelDoc2.IGetUserUnit`
- `IModelDoc2.ISetAngularUnits`
- `IModelDoc2.SetAngularUnits`
