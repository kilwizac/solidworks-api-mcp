---
type: method
interface: IPartingLineFeatureData
member: ISetPartingLines
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IPartingLineFeatureData.ISetPartingLines

Sets the edges to use as parting lines.

## Signature

```csharp
void ISetPartingLines(System.Int32 Count, ref Edge EntIn)
```

## Parameters

- `Count` (System.Int32): Number of edges to use as parting lines
- `EntIn` (Edge):

  - in-process, unmanaged C++: Poitner to an array of edges to use as parting lines of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingLineFeatureData.PartingLines`
- `IPartingLineFeatureData.IGetPartingLines`
- `IPartingLineFeatureData.GetPartingLinesCount`
