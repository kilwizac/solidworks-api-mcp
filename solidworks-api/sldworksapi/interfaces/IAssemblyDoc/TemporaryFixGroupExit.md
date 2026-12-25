---
type: method
interface: IAssemblyDoc
member: TemporaryFixGroupExit
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.TemporaryFixGroupExit

Changes components that were temporarily fixed or grouped back to floating or ungrouped after such operations as drag, move, rotate, etc.

## Signature

```csharp
void TemporaryFixGroupExit()
```

## Remarks

To temporarily change floating or ungrouped components to fixed or grouped, call IAssemblyDoc::TemporaryFixGroup.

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
