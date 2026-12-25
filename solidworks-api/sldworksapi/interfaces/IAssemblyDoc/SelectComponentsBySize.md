---
type: method
interface: IAssemblyDoc
member: SelectComponentsBySize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [assemblies, core, selections, ui]
---

# IAssemblyDoc.SelectComponentsBySize

Selects assembly components by percent of assembly size.

## Signature

```csharp
System.Boolean SelectComponentsBySize(System.Double Percent)
```

## Parameters

- `Percent` (System.Double): 0.0 <= Percent of assembly size <= 100.0

## Return Value

True if Percent is valid, false if Percent > 100 or Percent < 0

## Remarks

This method corresponds to Tools > Component Selection > Select By Size.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Select Assembly Components by Size (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Assembly_Components_by_Size_Example_VB.htm)
- [Select Assembly Components by Size (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Assembly_Components_by_Size_Example_VBNET.htm)
- [Select Assembly Components by Size (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Assembly_Components_by_Size_Example_CSharp.htm)

## See Also

- `IModelDocExtension.SelectByID2`
- `IModelDocExtension.SelectAll`
