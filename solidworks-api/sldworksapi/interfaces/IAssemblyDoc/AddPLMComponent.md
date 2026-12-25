---
type: method
interface: IAssemblyDoc
member: AddPLMComponent
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AddPLMComponent

Adds the specified component from a 3DEXPERIENCE collaborative space to the specified location in this assembly in SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Signature

```csharp
System.Object AddPLMComponent(System.String PLMID, System.String ConfigName, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `PLMID` (System.String): Unique ID of a component
- `ConfigName` (System.String): Name of the configuration (Physical Product) from which to load the component
- `X` (System.Double): X-coordinate of the component center
- `Y` (System.Double): Y-coordinate of the component center
- `Z` (System.Double): Z-coordinate of the component center

## Return Value

IComponent2

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## See Also

- `IAssemblyDoc.ReplacePLMComponents`
