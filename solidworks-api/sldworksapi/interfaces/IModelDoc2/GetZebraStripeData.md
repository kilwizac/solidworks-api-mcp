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
void GetZebraStripeData(out System.Double Size, out System.Double Ratio, out System.Int32 Color1, out System.Int32 Color2)
```

## Parameters

- `Size` (System.Double): Number of stripes
- `Ratio` (System.Double): Width of the stripes
- `Color1` (System.Int32): First color in zebra stripe design
- `Color2` (System.Int32): Second color in zebra stripe design

## Remarks

The size parameter is inversely related; a large size value generates lots of small stripes.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## See Also

- `IModelDoc2.SetZebraStripeData`
- `IModelView.DisplayZebraStripes`
