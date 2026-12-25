---
type: method
interface: IModelDoc2
member: SketchMirror
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchMirror

Creates new entities that are mirror images of the selected entities.

## Signature

```csharp
void SketchMirror()
```

## Remarks

If the entity to mirror is:
- a sketch segment, then use a selection mark of 1
- a centerline, then use a selection mark of 2

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
