---
type: method
interface: IAssemblyDoc
member: InsertJoin2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.InsertJoin2

Constructs a feature from merged selected components.

## Signature

```csharp
System.Boolean InsertJoin2(System.Boolean HideParts, System.Boolean ForceContact)
```

## Parameters

- `HideParts` (System.Boolean): True hides the original components after the join is complete, false shows them
- `ForceContact` (System.Boolean): True joins any coincident faces and intruding volumes, false does not

## Return Value

True if feature creation was successful, false if it was not

## Remarks

When you use this method, SOLIDWORKS must be in Edit Part mode for the target part. You must also preselect the component parts to be merged into the edited part.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert Join Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_CSharp.htm)
- [Insert Join Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VBNET.htm)
- [Insert Join Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Join_Feature_Example_VB.htm)

## See Also

- `IJoinFeatureData`
