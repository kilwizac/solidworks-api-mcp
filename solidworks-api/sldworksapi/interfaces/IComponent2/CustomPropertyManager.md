---
type: property
interface: IComponent2
member: CustomPropertyManager
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2024 SP0
categories: [assemblies]
readonly: true
---

# IComponent2.CustomPropertyManager

Gets the configuration-specific custom property manager for this assembly component.

## Signature

```csharp
System.Object CustomPropertyManager(System.String ConfigurationName) {get;}
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration for which to get custom properties; empty string to obtain document-specific custom properties

## Return Value

ICustomPropertyManager

## Availability

SOLIDWORKS 2024 FCS, Revision Number 32

## Examples

- [Example on the help page of IComponent2.CustomPropertyManager](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IComponent2~CustomPropertyManager.html)
