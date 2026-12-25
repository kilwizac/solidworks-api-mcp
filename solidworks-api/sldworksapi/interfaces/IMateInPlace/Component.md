---
type: property
interface: IMateInPlace
member: Component
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMateInPlace.Component

Gets the component for this Inplace mate.

## Signature

```csharp
Component2 Component {get;}
```

## Return Value

Component

## Remarks

The component instance tree of a subassembly is not loaded because a subassembly does not have a view of its own. Thus, this property returns NULL if the Inplace mate is in a subassembly.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Component Names and Types for Inplace Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Names_and_Types_for_Inplace_Mate_Example_VB.htm)
