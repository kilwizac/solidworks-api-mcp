---
type: method
interface: IDraftFeatureData2
member: ISetFacesToDraft
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IDraftFeatureData2.ISetFacesToDraft

Sets the faces to which to apply the draft feature.

## Signature

```csharp
void ISetFacesToDraft(System.Int16 Count, ref Face2 FaceArray)
```

## Parameters

- `Count` (System.Int16): Number of faces
- `FaceArray` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.GetFacesToDraftCount`
- `IDraftFeatureData2.IGetFacesToDraft`
- `IDraftFeatureData2.FacesToDraft`
