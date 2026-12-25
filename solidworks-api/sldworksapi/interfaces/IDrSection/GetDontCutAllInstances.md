---
type: method
interface: IDrSection
member: GetDontCutAllInstances
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings]
---

# IDrSection.GetDontCutAllInstances

Gets whether all instances of the specified component are uncut in this section view or only in the specified component.

## Signature

```csharp
System.Boolean GetDontCutAllInstances(Component LpComp)
```

## Parameters

- `LpComp` (Component): Pointer to the IComponent2 object

## Return Value

True if all instances of the selected component are left uncut, false if only the selected component is left uncut

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IDrSection.SetDontCutAllInstances`
