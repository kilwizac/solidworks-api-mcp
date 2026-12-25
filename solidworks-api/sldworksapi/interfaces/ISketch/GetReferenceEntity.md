---
type: method
interface: ISketch
member: GetReferenceEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
---

# ISketch.GetReferenceEntity

Gets the entity on which this sketch was created.

## Signature

```csharp
System.Object GetReferenceEntity(ref System.Int32 LEntityType)
```

The help page gives `LEntityType` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `LEntityType` (System.Int32): Entity type as defined in swSelectType_e (only swSelFACES and swSelDATUMPLANES are valid values for this method)

## Return Value

Either a reference plane or a face, depending on the value of lEntityType

## Remarks

If the sketch resides on a face that is consumed by subsequent features, then this method returns NULL and swSelNOTHING. To get to the face, edit the sketch using IModelDoc2::EditSketch.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Plane On Which Sketch Created (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Plane_on_which_Sketch_Created_Example_VB.htm)
- [Get Plane or Face for Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Plane_or_Face_for_Sketch_Example_VB.htm)
