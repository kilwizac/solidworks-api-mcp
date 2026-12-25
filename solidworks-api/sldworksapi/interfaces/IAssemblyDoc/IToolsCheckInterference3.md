---
type: method
interface: IAssemblyDoc
member: IToolsCheckInterference3
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IToolsCheckInterference3

Obsolete.

## Signature

```csharp
void IToolsCheckInterference3(System.Int32 NumComponents, ref Component2 LpComponents, System.Boolean CoincidentInterference, out System.Object PComp, out System.Object PFace)
```

## Parameters

- `NumComponents` (System.Int32): Number of components to check
- `LpComponents` (Component2): Array of components being checked for interference
- `CoincidentInterference` (System.Boolean): True to check for coincident interference, false to not
- `PComp` (System.Object): Array of components where interference has been found
- `PFace` (System.Object): Array of faces where interference has been found

## Remarks

This method returns:
- an empty array of faces for components that have coincident faces that touch.
- an array of components for components that touch.

For each face that intersects, there is a corresponding component.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IAssemblyDoc.ToolsCheckInterference2`
- `IInterferenceDetectionMgr`
- `IInterference`
- `IModeler.CheckInterference3`
- `IModeler.ICheckInterference3`
- `IModeler.ICheckInterferenceCount3`
