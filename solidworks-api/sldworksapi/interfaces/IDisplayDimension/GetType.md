---
type: method
interface: IDisplayDimension
member: GetType
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 1999 SP6
categories: [dimensions]
---

# IDisplayDimension.GetType

Obsolete. Superseded by IDisplayDimension::Type2.

## Signature

```csharp
System.Int32 GetType()
```

## Return Value

Dimension type as defined in swDimensionType_e

## Remarks

Radial and diametric dimensions both return swRadialDimension. To determine how this radial dimension is currently displayed, use IDisplayDimension::Diametric and IDisplayDimension::DisplayAsLinear.

## Availability

SOLIDWORKS 99 SP06, datecode 1999355

## See Also

- `IDisplayDimension.Type2`
- `IDisplayDimension.Diametric`
