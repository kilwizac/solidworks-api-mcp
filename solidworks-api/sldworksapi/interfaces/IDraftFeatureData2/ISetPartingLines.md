---
type: method
interface: IDraftFeatureData2
member: ISetPartingLines
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IDraftFeatureData2.ISetPartingLines

Sets the parting lines for this draft feature.

## Signature

```csharp
void ISetPartingLines(System.Int16 Count, ref Edge LineArray)
```

## Parameters

- `Count` (System.Int16): Number of parting lines
- `LineArray` (Edge):

  - in-process, unmanaged C++: Pointer to an array of parting lines of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDraftFeatureData2.GetPartingLinesCount`
- `IDraftFeatureData2.IGetPartingLines`
- `IDraftFeatureData2.PartingLines`
