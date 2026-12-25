---
type: method
interface: IModelDoc2
member: ChangeSketchPlane
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.ChangeSketchPlane

Obsolete. Superseded by IModelDocExtension::ChangeSketchPlane.

## Signature

```csharp
System.Boolean ChangeSketchPlane()
```

## Return Value

True if the change was successful, false otherwise

## Remarks

Every sketch is associated with a plane (for example, a reference plane or a planar face). You must preselect the sketch and the new plane or face before using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Change Plane of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Sketch_of_Plane_Example.htm)
