---
type: method
interface: IAssemblyDoc
member: TemporaryFixGroup
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.TemporaryFixGroup

Temporarily fix or group selected components during such operations as drag, move, rotate, etc.

## Signature

```csharp
void TemporaryFixGroup()
```

## Remarks

Use the following selection marks with IModelDocExtension::SelectByID2 to select the components:
- 0 = Components to fix

- 2 = Components to group

Call IAssemblyDoc::TemporaryFixGroupExit to change the components back to floating or ungrouped.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Temporarily Fix and Group Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Temporarily_Fix_and_Group_Components_Example_CSharp.htm)
- [Temporarily Fix and Group Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Temporarily_Fix_and_Group_Components_Example_VBNET.htm)
- [Temporarily Fix and Group Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Temporarily_Fix_and_Group_Components_Example_VB.htm)

## See Also

- `IComponent2.IsFixed`
- `IAssemblyDoc.FixComponent`
- `IAssemblyDoc.UnfixComponent`
