---
type: method
interface: IAssemblyDoc
member: ISetComponentState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ISetComponentState

Sets the suppression state for the specified components.

## Signature

```csharp
System.Boolean ISetComponentState(System.Int32 SuppressionState, System.Int32 NumComps, ref Component2 CompArr, System.Int32 ConfigOption, System.String WhichConfig, System.Boolean SaveClosedDocs)
```

## Parameters

- `SuppressionState` (System.Int32): Component suppression state as defined in swComponentSuppressionState_e (see Remarks)
- `NumComps` (System.Int32): Number of components to change
- `CompArr` (Component2): Array of components to change of size numComps
- `ConfigOption` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `WhichConfig` (System.String): Name of the configuration to change
- `SaveClosedDocs` (System.Boolean): True saves closed documents, false does not

## Return Value

True if the components were changed, false if not

## Remarks

You cannot set a component to lightweight using this method. Instead, use IComponent::SetSuppression2.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.SetComponentState`
