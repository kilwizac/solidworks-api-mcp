---
type: method
interface: IPartingLineFeatureData
member: IGetPartingLines
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.IGetPartingLines

Gets the edges used as parting lines.

## Signature

```csharp
Edge IGetPartingLines(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of edges used as parting lines

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges used as parting lines of size Count
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call IPartingLineFeatureData::GetPartingLinesCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.ISetPartingLines`
- `IPartingLineFeatureData.PartingLines`
