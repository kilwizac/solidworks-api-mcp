---
type: property
interface: ISplitLineFeatureData
member: SplitTools
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ISplitLineFeatureData.SplitTools

Gets or sets the tools used to make the split.

## Signature

```csharp
System.Object SplitTools {get; set;}
```

## Return Value

Array of tools used to make the split

## Remarks

Reference planes, planar model faces, and bodies are valid tools for a split.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.GetSplitToolsCount`
- `ISplitLineFeatureData.IGetSplitTools`
- `ISplitLineFeatureData.ISetSplitTools`
