---
type: method
interface: IPrimaryMemberFacePlaneIntersectionFeatureData
member: SetParameterFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, geometry]
---

# IPrimaryMemberFacePlaneIntersectionFeatureData.SetParameterFaces

Sets the parameter faces of this structure system member.

## Signature

```csharp
System.Boolean SetParameterFaces(System.Object Faces)
```

## Parameters

- `Faces` (System.Object): Array of IFace2s

## Return Value

True if parameter faces successfully set, false if not

## Remarks

Only swSelectType_e.swSelFACES type entities can be set using this method.

At edit time you can set only one parameter face.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IPrimaryMemberFacePlaneIntersectionFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberFacePlaneIntersectionFeatureData.html)
