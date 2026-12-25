---
type: property
interface: IComponent2
member: ComponentReference
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies]
readonly: false
---

# IComponent2.ComponentReference

Gets or sets a component reference for this component.

## Signature

```csharp
System.String ComponentReference {get; set;}
```

## Return Value

Component reference string

## Remarks

Call IModelDoc2::ForceRebuild3 after setting a component reference.

To remove a component reference, set the component reference string to "".

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Component Name from Selected Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Name_From_Selected_Entity_Example_VBNET.htm)
- [Get Component Name from Selected Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Name_From_Selected_Entity_Example_VB.htm)
- [Get Component Name from Selected Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Name_From_Selected_Entity_Example_CSharp.htm)
