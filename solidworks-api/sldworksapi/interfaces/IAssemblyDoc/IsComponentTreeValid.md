---
type: method
interface: IAssemblyDoc
member: IsComponentTreeValid
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IsComponentTreeValid

Checks the validity of the component tree for this assembly.

## Signature

```csharp
System.Boolean IsComponentTreeValid()
```

## Return Value

True if the component tree is currently valid, false if the tree is currently invalid

## Remarks

In certain cases, the current assembly component tree is invalid.

- You cannot query the assembly for a list of components (IComponent2::GetChildren) or use existing IComponent2 objects to make function calls.
- If you use the IComponent2 object's methods, then this method returns a NULL or empty value.

## Availability

SOLIDWORKS 99, datecode 1999207
