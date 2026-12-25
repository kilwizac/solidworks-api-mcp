---
type: method
interface: IAssemblyDoc
member: ComponentReload2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus
categories: [assemblies, core, ui]
---

# IAssemblyDoc.ComponentReload2

Reloads and/or sets the read-only state of the specified component.

## Signature

```csharp
System.Int32 ComponentReload2(System.Object Component, System.Boolean ReadOnly, System.Int32 Options)
```

## Parameters

- `Component` (System.Object): IComponent2
- `ReadOnly` (System.Boolean): True to set Component read-only after reload, false to allow write access
- `Options` (System.Int32): Reload option as defined by swComponentReloadOption_e

## Return Value

Error code as defined by swComponentReloadError_e

## Remarks

This method is analogous to the Reload dialog that appears when you right-click on an assembly component in the FeatureManager design tree and select Reload. For more information, read the SOLIDWORKS Design user-interface Help > Fundamentals > Document Basics > Multi-User Environment > Reload topic.

## Availability

SOLIDWORKS 2001Plus and later

## Examples

- [Example on the help page of IAssemblyDoc.ComponentReload2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAssemblyDoc~ComponentReload2.html)

## See Also

- `IAssemblyDoc.ReplaceComponents2`
- `IModelDoc2.ReloadOrReplace`
