---
type: method
interface: IModelDoc2
member: GetZebraStripeData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetZebraStripeData

Gets zebra line data.

## Signature

```csharp
void GetZebraStripeData(ref System.Double Size, ref System.Double Ratio, ref System.Int32 Color1, ref System.Int32 Color2)
```

The help page gives `Color1`, `Color2`, `Ratio` and `Size` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Size` (System.Double): Number of stripes
- `Ratio` (System.Double): Width of the stripes
- `Color1` (System.Int32): First color in zebra stripe design
- `Color2` (System.Int32): Second color in zebra stripe design

## Remarks

The size parameter is inversely related; a large size value generates lots of small stripes.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetZebraStripeData`
- `IModelView.DisplayZebraStripes`
