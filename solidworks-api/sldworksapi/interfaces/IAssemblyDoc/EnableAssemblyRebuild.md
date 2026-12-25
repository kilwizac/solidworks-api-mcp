---
type: property
interface: IAssemblyDoc
member: EnableAssemblyRebuild
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies, core, ui]
readonly: false
---

# IAssemblyDoc.EnableAssemblyRebuild

Gets or sets whether to suspend the rebuild of the assembly.

## Signature

```csharp
System.Boolean EnableAssemblyRebuild {get; set;}
```

## Return Value

True to suspend rebuilding the assembly, false to rebuild the assembly (false is the default)

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Suspend Automatic Rebuilds (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Suspend_Automatic_Rebuilds_of_an_Assembly_Example_VB.htm)
