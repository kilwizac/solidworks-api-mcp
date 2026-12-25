---
type: method
interface: IConfiguration
member: IGetCustomProperties
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IConfiguration.IGetCustomProperties

Obsolete. Superseded by IConfiguration::CustomPropertyManager.

## Signature

```csharp
void IGetCustomProperties(System.Int32 NumProps, ref System.String PropNames, ref System.String PropValues, ref System.Int32 PropTypes)
```

The help page gives `PropNames`, `PropTypes` and `PropValues` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `NumProps` (System.Int32)
- `PropNames` (System.String)
- `PropValues` (System.String)
- `PropTypes` (System.Int32)
