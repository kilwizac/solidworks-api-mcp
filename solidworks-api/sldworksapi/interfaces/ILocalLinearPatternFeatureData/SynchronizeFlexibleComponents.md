---
type: property
interface: ILocalLinearPatternFeatureData
member: SynchronizeFlexibleComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.SynchronizeFlexibleComponents

Gets or sets whether to synchronize the movement of patterned flexible subassembly components with seed flexible subassembly components in this linear component pattern feature.

## Signature

```csharp
System.Boolean SynchronizeFlexibleComponents {get; set;}
```

## Return Value

True to synchronize the movement of patterned flexible subassembly components with seed flexible subassembly components, false to not

## Remarks

This property is valid for a linear pattern of flexible subassemblies.

If this property is set to true, then when you move components in the seed flexible subassembly, components in the patterned flexible subassemblies also move, and vice versa.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ILocalLinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILocalLinearPatternFeatureData.html)
