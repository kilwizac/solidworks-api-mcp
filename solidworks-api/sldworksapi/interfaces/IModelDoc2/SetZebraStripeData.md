---
type: method
interface: IModelDoc2
member: SetZebraStripeData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetZebraStripeData

Sets the zebra-line data.

## Signature

```csharp
void SetZebraStripeData(System.Double Size, System.Double Ratio, System.Int32 Color1, System.Int32 Color2)
```

## Parameters

- `Size` (System.Double): Number of stripes
- `Ratio` (System.Double): Width of the stripes
- `Color1` (System.Int32): First color in zebra stripe design
- `Color2` (System.Int32): Second color in zebra stripe design

## Remarks

The Size parameter is inversely related; a large size value generates lots of small stripes.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetZebraStripeData`
- `IModelView.DisplayZebraStripes`
