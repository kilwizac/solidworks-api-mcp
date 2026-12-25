---
type: method
interface: IModelDoc2
member: IGetActiveSketch2
returns: Sketch
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.IGetActiveSketch2

Gets the active sketch.

## Signature

```csharp
Sketch IGetActiveSketch2()
```

## Return Value

Active sketch

## Remarks

Before you can use this method, you must select and activate a sketch. You can use IModelDocExtension::SelectByID2 to select a sketch and ISketchManager::InsertSketch to make the sketch active.

For an example of getting a sketch through feature traversal, see Get Sketches (C++).

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Cylinder (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cylinder_Example_CPlusPlus_COM.htm)

## See Also

- `IModelDoc2.GetActiveSketch2`
