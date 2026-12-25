---
type: method
interface: IAssemblyDoc
member: ReplacePLMComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ReplacePLMComponents

Replaces a selected SOLIDWORKS Design connected to the 3DEXPERIENCE platform component in this assembly with the specified component from a 3DEXPERIENCE collaborative space.

## Signature

```csharp
System.Boolean ReplacePLMComponents(System.String PLMID, System.String ConfigName, System.Boolean ReplaceAllInstance, System.Int32 UseConfigChoice, System.Boolean ReAttachMates)
```

## Parameters

- `PLMID` (System.String): Unique ID of a replacement component in the collaboration space
- `ConfigName` (System.String): Name of a configuration (Physical Product) in the replacement component; an empty string indicates the default configuration of the replacement component
- `ReplaceAllInstance` (System.Boolean): True to replace all instances of the selected components with the replacement component, false to not
- `UseConfigChoice` (System.Int32): Configuration to use as defined in swReplaceComponentsConfiguration_e
- `ReAttachMates` (System.Boolean): True to reattach any existing mates to the replacement component, false to not

## Return Value

True if the selected component is replaced, false if not

## Remarks

Before calling this method, save any components that have been modified in this assembly. This method closes any open component files without saving modifications.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## See Also

- `IAssemblyDoc.AddPLMComponent`
