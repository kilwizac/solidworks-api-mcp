---
type: method
interface: ISplitBodyFeatureData
member: ISetSplitBodies
returns: void
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.ISetSplitBodies

Obsolete. Superseded by ISplitBodyFeatureData::SetSplitBodies2.

## Signature

```csharp
void ISetSplitBodies(System.Int32 Count, ref System.String PathArr, ref System.Boolean FlagArr)
```

## Parameters

- `Count` (System.Int32): Number of split bodies for this Split feature
- `PathArr` (System.String):

  - in-process, unmanaged C++: Pointer to an array of paths and file names of the split bodies

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `FlagArr` (System.Boolean):

  - in-process, unmanaged C++: Pointer to an array of booleans indicating whether corresponding PathArr bodies are consumed; true indicates the body is removed from the original part, false otherwise
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.SetSplitBodies`
- `ISplitBodyFeatureData.GetSplitBodiesCount`
- `ISplitBodyFeatureData.IGetSplitBodies`
- `ISplitBodyFeatureData.GetSplitBodies`
