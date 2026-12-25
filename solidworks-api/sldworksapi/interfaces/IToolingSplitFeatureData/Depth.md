---
type: property
interface: IToolingSplitFeatureData
member: Depth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IToolingSplitFeatureData.Depth

Gets or sets the depth of the block in the specified direction for this tooling split feature.

## Signature

```csharp
System.Double Depth(System.Int32 Dir) {get; set;}
```

## Parameters

- `Dir` (System.Int32):

  - 0 = Depth in Direction 1
  - 1 = Depth in Direction 2

## Return Value

Depth

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IToolingSplitFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IToolingSplitFeatureData.html)
