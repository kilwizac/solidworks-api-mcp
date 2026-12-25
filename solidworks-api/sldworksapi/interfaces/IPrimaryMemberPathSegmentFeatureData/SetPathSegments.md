---
type: method
interface: IPrimaryMemberPathSegmentFeatureData
member: SetPathSegments
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IPrimaryMemberPathSegmentFeatureData.SetPathSegments

Gets the path segments, curves, and edges to create the structure system member.

## Signature

```csharp
System.Boolean SetPathSegments(System.Object PathSegments)
```

## Parameters

- `PathSegments` (System.Object): Array of ISketchSegments, IReferenceCurves, and/or IEdges

## Return Value

True if path segments successfully set, false if not

## Remarks

For .NET applications, you must marshal the PathSegments array to IDispatch object arrays before calling this method. See IDispatch Object Arrays as Input in .NET.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [ICornerManagementFolder](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICornerManagementFolder.html)
- [IPrimaryMemberPathSegmentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPrimaryMemberPathSegmentFeatureData.html)
