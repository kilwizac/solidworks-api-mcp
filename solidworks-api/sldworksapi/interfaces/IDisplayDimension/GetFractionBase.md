---
type: method
interface: IDisplayDimension
member: GetFractionBase
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDisplayDimension.GetFractionBase

Gets whether this display dimension is displayed as a decimal value or a fraction.

## Signature

```csharp
System.Int32 GetFractionBase()
```

## Return Value

Value indicating decimal or fractional display as defined in swFractionDisplay_e

## Remarks

The unit display settings of a display dimension are controlled by a value that SOLIDWORKS stores in one of two places: on the owning document or on the individual display dimension. Use IDisplayDimension::GetUseDocUnits to determine whether this IDisplayDimension uses the document default or a specific value set for this IDisplayDimension.

If this display dimension is using the unit information stored locally on the DisplayDimension, this method returns a value defined in swFractionDisplay_e. If this display dimension uses settings from the document, then this method returns -1.

Use IDisplayDimension::SetUnits to set the units settings of a display dimension.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.GetFractionValue`
- `IDisplayDimension.GetRoundToFraction`
- `IDisplayDimension.GetUnits`
- `IDisplayDimension.SetUnits`
- `IDisplayDimension.GetUseDocUnits`
