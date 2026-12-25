---
type: method
interface: IAdvancedSelectionCriteria
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies, selections]
---

# IAdvancedSelectionCriteria.Select

Selects the assembly components that satisfy the current advanced selection criteria.

## Signature

```csharp
System.Boolean Select()
```

## Return Value

True if the components are selected, false if not

## Remarks

Call this method after either:
- Loading the criteria from a *.xml file or a *.sqy legacy file.

- or -

- Adding items to the advanced component selection criteria list.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IAdvancedSelectionCriteria](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAdvancedSelectionCriteria.html)
