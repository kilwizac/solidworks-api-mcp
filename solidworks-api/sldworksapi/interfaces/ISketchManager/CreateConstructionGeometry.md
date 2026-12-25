---
type: method
interface: ISketchManager
member: CreateConstructionGeometry
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketchManager.CreateConstructionGeometry

Sets selected sketch segments to be construction geometry instead of sketch geometry.

## Signature

```csharp
void CreateConstructionGeometry()
```

## Remarks

This method supports all document types, unlike IDrawingDoc::CreateConstructionGeometry, which only supports drawing documents. Both methods perform the same functionality.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
