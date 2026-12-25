---
type: method
interface: IModelDoc2
member: IInsertProjectedSketch2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.IInsertProjectedSketch2

Projects the selected sketch items from the current sketch onto a selected surface.

## Signature

```csharp
Feature IInsertProjectedSketch2(System.Int32 Reverse)
```

## Parameters

- `Reverse` (System.Int32): 1 to reverse the projected direction

## Return Value

Newly created feature or NULL if the operation fails

## Remarks

You can reverse the direction in which the curve is projected. This is necessary only when the selected face wraps around the plane of the curve. For example, if the sketch being projected is surrounded by a cylindrical face, then two possible projections exist. The Reverse argument switches the direction based on the normal vector of the sketch. The default direction is along the sketch normal.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertProjectedSketch`
