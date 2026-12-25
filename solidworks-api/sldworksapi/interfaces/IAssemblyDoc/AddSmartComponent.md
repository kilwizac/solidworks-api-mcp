---
type: method
interface: IAssemblyDoc
member: AddSmartComponent
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddSmartComponent

Adds the specified component at the specified coordinates as a Smart Component to this assembly.

## Signature

```csharp
Component2 AddSmartComponent(System.String CompName, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `CompName` (System.String): Path and filename of the part document to add as a Smart Component
- `X` (System.Double): X coordinate for the Smart Component
- `Y` (System.Double): Y coordinate for the Smart Component
- `Z` (System.Double): Z coordinate for the Smart Component

## Return Value

Smart Component

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IAssemblyDoc.CreateSmartComponent`
- `IComponent2.GetSmartComponentData`
- `IComponent2.IsSmartComponent`
- `IComponent2.SetSmartComponentData`
- `ISmartComponentFeatureData`
