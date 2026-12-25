---
type: method
interface: IFacet
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [documents, geometry, selections]
---

# IFacet.Select

Selects the specified facet.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, System.Object Data)
```

## Parameters

- `Append` (System.Boolean): True to append this selection to the selection list, false to replace the selection list with this selection
- `Data` (System.Object): Pointer to the ISelectData object

## Return Value

True if the facet is selected, false if not

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IFacet](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFacet.html)
