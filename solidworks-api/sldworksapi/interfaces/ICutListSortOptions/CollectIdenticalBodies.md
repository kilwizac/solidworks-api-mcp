---
type: property
interface: ICutListSortOptions
member: CollectIdenticalBodies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
readonly: false
---

# ICutListSortOptions.CollectIdenticalBodies

Gets or sets whether to collect identical bodies into a cut list sub-folder.

## Signature

```csharp
System.Boolean CollectIdenticalBodies {get; set;}
```

## Return Value

True to collect identical bodies, false to not

## Remarks

If set to true, this property puts all bodies that are geometrically identical, but generated in different features, into a cut list item sub-folder in the FeatureManager design tree.

If this is a weldment, identical bodies do not move between weldment sub-folders during the sort.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [ICutListSortOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICutListSortOptions.html)
